import React from 'react'
import Box from '@mui/material/Box';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';

export default function Layer() {
  return (
    <Box sx={{ minHeight: 352, minWidth: 250 }}>
      <SimpleTreeView>
        
        <TreeItem sx={{textAlign:'start'}} itemId="grid" label=" محیط زیستی">
          <TreeItem sx={{textAlign:'start'}}  itemId="grid-community" label="----------" />
          <TreeItem  sx={{textAlign:'start'}} itemId="grid-pro" label="-------" />
          <TreeItem  sx={{textAlign:'start'}} itemId="grid-premium" label="--------" />
        </TreeItem>
        <TreeItem sx={{textAlign:'start'}} itemId="pickers" label="اقتصادی - اجتماعی">
          <TreeItem sx={{textAlign:'start'}} itemId="pickers-community" label="-------" />
          <TreeItem sx={{textAlign:'start'}} itemId="pickers-pro" label="-------" />
        </TreeItem>
        <TreeItem sx={{textAlign:'start'}} itemId="charts" label="مراکز مهم">
          <TreeItem sx={{textAlign:'start'}} itemId="charts-community" label="-------" />
          <TreeItem sx={{textAlign:'start'}} itemId="charts-pro" label="--------" />
        </TreeItem>
        <TreeItem sx={{textAlign:'start'}} itemId="tree-view" label="پارسل های شهری">
          <TreeItem sx={{textAlign:'start'}} itemId="tree-view-community" label="پارسل های شهر مشهد" onClick={()=>{}}/>
          <TreeItem sx={{textAlign:'start'}} itemId="tree-view-pro" label="------" />
        </TreeItem>
      </SimpleTreeView>
    </Box>
  )
}
